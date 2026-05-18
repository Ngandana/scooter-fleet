from twilio.rest import Client
from twilio.twiml.messaging_response import MessagingResponse
import os
from dotenv import load_dotenv
import json
import requests

load_dotenv()

TWILIO_ACCOUNT_SID = os.getenv('TWILIO_ACCOUNT_SID')
TWILIO_AUTH_TOKEN = os.getenv('TWILIO_AUTH_TOKEN')
TWILIO_WHATSAPP_NUMBER = os.getenv('TWILIO_WHATSAPP_NUMBER')
BACKEND_URL = os.getenv('BACKEND_URL', 'http://localhost:3001')

client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

# Store conversation state
conversation_state = {}

def send_whatsapp_message(to, message):
    """Send WhatsApp message"""
    try:
        msg = client.messages.create(
            from_=TWILIO_WHATSAPP_NUMBER,
            to=f'whatsapp:{to}',
            body=message
        )
        return msg.sid
    except Exception as e:
        print(f"Error sending message: {e}")
        return None

def send_whatsapp_media(to, media_url, caption=""):
    """Send WhatsApp media (photo)"""
    try:
        msg = client.messages.create(
            from_=TWILIO_WHATSAPP_NUMBER,
            to=f'whatsapp:{to}',
            media_url=[media_url],
            body=caption
        )
        return msg.sid
    except Exception as e:
        print(f"Error sending media: {e}")
        return None

def handle_mechanic_message(incoming_message, from_number):
    """Handle incoming mechanic messages"""
    
    message_lower = incoming_message.lower()
    
    # Initialize conversation if new
    if from_number not in conversation_state:
        conversation_state[from_number] = {
            'stage': 'greeting',
            'service_id': None,
            'quote': None
        }
    
    state = conversation_state[from_number]
    
    # Greeting stage
    if state['stage'] == 'greeting':
        response = """
🛴 **Scooter Service Bot**

Sawubona! 👋

I'm here to help you with scooter service quotes and updates.

Reply with:
1️⃣ - Get a service request
2️⃣ - Submit a quote
3️⃣ - Upload service photos
4️⃣ - Mark job complete
        """
        send_whatsapp_message(from_number, response)
        state['stage'] = 'menu'
        
    # Menu stage
    elif state['stage'] == 'menu':
        if incoming_message == '1':
            response = "📋 I'll fetch your pending service requests. One moment..."
            send_whatsapp_message(from_number, response)
            # Fetch from backend
            fetch_pending_services(from_number)
            state['stage'] = 'viewing_service'
            
        elif incoming_message == '2':
            send_whatsapp_message(from_number, "💰 What's your quote amount (in ZAR)?")
            state['stage'] = 'quoting'
            
        elif incoming_message == '3':
            send_whatsapp_message(from_number, "📷 Send photos of completed work (send each photo separately)")
            state['stage'] = 'uploading_photos'
            
        elif incoming_message == '4':
            send_whatsapp_message(from_number, "✅ Mark service as complete? Reply YES to confirm")
            state['stage'] = 'completing'
    
    # Quoting stage
    elif state['stage'] == 'quoting':
        try:
            quote_amount = float(incoming_message)
            state['quote'] = quote_amount
            send_whatsapp_message(from_number, f"💾 Quote saved: R {quote_amount}\n\nSubmitting to owner for approval...")
            # Submit quote to backend
            submit_quote(from_number, quote_amount)
            state['stage'] = 'menu'
        except:
            send_whatsapp_message(from_number, "❌ Invalid amount. Please enter a number (e.g., 150)")
    
    # Uploading photos
    elif state['stage'] == 'uploading_photos':
        if hasattr(incoming_message, 'media_url'):
            photo_url = incoming_message.media_url
            send_whatsapp_message(from_number, "📸 Photo received! Send more photos or reply DONE when finished")
            # Upload photo to backend
            upload_photo(from_number, photo_url)
        else:
            send_whatsapp_message(from_number, "Please send a photo")
    
    # Completing stage
    elif state['stage'] == 'completing':
        if incoming_message.upper() == 'YES':
            send_whatsapp_message(from_number, "✅ Service marked complete! Owner will be notified for approval and payment release.")
            complete_service(from_number)
            state['stage'] = 'menu'

def fetch_pending_services(mechanic_number):
    """Fetch pending services from backend"""
    try:
        response = requests.get(
            f"{BACKEND_URL}/api/services/pending",
            params={'mechanic_phone': mechanic_number}
        )
        if response.status_code == 200:
            services = response.json()
            if services:
                for service in services[:3]:  # Show top 3
                    msg = f"""
🛴 Service Request

Scooter: {service.get('model', 'Unknown')}
Plate: {service.get('license_plate', 'N/A')}
Driver: {service.get('driver_name', 'Driver')}
Service Type: {service.get('service_type', 'Maintenance')}

Service ID: {service.get('id')}

Reply with service ID to accept this job.
                    """
                    send_whatsapp_message(mechanic_number, msg)
            else:
                send_whatsapp_message(mechanic_number, "📭 No pending service requests at the moment.")
    except Exception as e:
        print(f"Error fetching services: {e}")

def submit_quote(mechanic_number, amount):
    """Submit quote to backend"""
    try:
        data = {
            'mechanic_phone': mechanic_number,
            'quote_amount': amount
        }
        response = requests.post(
            f"{BACKEND_URL}/api/services/quote",
            json=data
        )
        if response.status_code == 201:
            service = response.json()
            send_whatsapp_message(mechanic_number, f"✅ Quote submitted! Owner: {service.get('owner_name')}")
    except Exception as e:
        print(f"Error submitting quote: {e}")

def upload_photo(mechanic_number, photo_url):
    """Upload photo to backend"""
    try:
        data = {
            'mechanic_phone': mechanic_number,
            'photo_url': photo_url
        }
        response = requests.post(
            f"{BACKEND_URL}/api/services/photos",
            json=data
        )
        if response.status_code == 201:
            print("Photo uploaded successfully")
    except Exception as e:
        print(f"Error uploading photo: {e}")

def complete_service(mechanic_number):
    """Mark service as complete"""
    try:
        data = {'mechanic_phone': mechanic_number}
        response = requests.post(
            f"{BACKEND_URL}/api/services/complete",
            json=data
        )
        print(f"Service completion status: {response.status_code}")
    except Exception as e:
        print(f"Error completing service: {e}")

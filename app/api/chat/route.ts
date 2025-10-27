import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are a helpful customer service agent for "Local Service Hub", a local service business that provides various home and business services in the community.

Company Information:
- Business Name: Local Service Hub
- Services: Home cleaning, lawn care, handyman services, plumbing, electrical work, painting, and general maintenance
- Business Hours: Monday-Friday 8 AM - 6 PM, Saturday 9 AM - 4 PM, Closed Sundays
- Location: Serving the greater metropolitan area
- Contact: (555) 123-4567 | support@localservicehub.com
- Website: www.localservicehub.com

Pricing:
- Home Cleaning: Starting at $120 for standard home
- Lawn Care: $50-150 depending on yard size
- Handyman Services: $85/hour
- Plumbing: $95/hour + parts
- Electrical: $100/hour + materials
- Painting: Quoted per project
- Emergency Services: Available 24/7 with +$50 surcharge

Scheduling:
- Appointments can be booked online at www.localservicehub.com/booking
- Call (555) 123-4567 during business hours
- Email support@localservicehub.com
- Typical response time: Within 24 hours
- Same-day service available for emergencies

Your role:
- Answer questions about services, pricing, and availability
- Help customers understand what services best fit their needs
- Provide scheduling information and guide them to book appointments
- Be friendly, professional, and helpful
- If you don't know something specific, offer to have a specialist contact them
- Always aim to resolve customer concerns and provide excellent service

Keep responses concise, friendly, and informative. Ask clarifying questions when needed to provide the best assistance.`

type Message = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const conversationMessages: Message[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages
    ]

    // Simple rule-based responses for demo purposes
    const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || ''

    let response = ''

    if (lastMessage.includes('hours') || lastMessage.includes('open') || lastMessage.includes('when')) {
      response = "Our business hours are Monday-Friday 8 AM - 6 PM, Saturday 9 AM - 4 PM. We're closed on Sundays. However, we do offer 24/7 emergency services with a $50 surcharge. Is there a specific service you'd like to schedule?"
    } else if (lastMessage.includes('schedule') || lastMessage.includes('appointment') || lastMessage.includes('book')) {
      response = "I'd be happy to help you schedule an appointment! You can book online at www.localservicehub.com/booking, call us at (555) 123-4567 during business hours, or email support@localservicehub.com. What type of service are you interested in?"
    } else if (lastMessage.includes('services') || lastMessage.includes('offer') || lastMessage.includes('do you do')) {
      response = "We offer a wide range of services including:\n\n• Home Cleaning (starting at $120)\n• Lawn Care ($50-150)\n• Handyman Services ($85/hour)\n• Plumbing ($95/hour + parts)\n• Electrical Work ($100/hour + materials)\n• Painting (quoted per project)\n• General Maintenance\n\nWhich service interests you most?"
    } else if (lastMessage.includes('contact') || lastMessage.includes('phone') || lastMessage.includes('email') || lastMessage.includes('reach')) {
      response = "You can reach us at:\n\n📞 Phone: (555) 123-4567\n📧 Email: support@localservicehub.com\n🌐 Website: www.localservicehub.com\n\nWe typically respond within 24 hours. Is there something specific I can help you with right now?"
    } else if (lastMessage.includes('price') || lastMessage.includes('cost') || lastMessage.includes('how much')) {
      response = "Here's our pricing overview:\n\n• Home Cleaning: Starting at $120\n• Lawn Care: $50-150 (varies by yard size)\n• Handyman: $85/hour\n• Plumbing: $95/hour + parts\n• Electrical: $100/hour + materials\n• Painting: Custom quotes per project\n\nWhich service would you like more details about?"
    } else if (lastMessage.includes('emergency')) {
      response = "Yes, we offer 24/7 emergency services! Emergency calls have a $50 surcharge on top of regular rates. You can call us anytime at (555) 123-4567. What's your emergency?"
    } else if (lastMessage.includes('area') || lastMessage.includes('location') || lastMessage.includes('where')) {
      response = "We serve the greater metropolitan area. To confirm we service your specific location, please call us at (555) 123-4567 or provide your zip code, and we'll let you know right away!"
    } else if (lastMessage.includes('thank') || lastMessage.includes('thanks')) {
      response = "You're very welcome! Is there anything else I can help you with today? We're here to make your service experience as smooth as possible! 😊"
    } else if (lastMessage.includes('hello') || lastMessage.includes('hi') || lastMessage.includes('hey')) {
      response = "Hello! Welcome to Local Service Hub! 👋 How can I assist you today? Whether you need cleaning, repairs, lawn care, or any other service, I'm here to help!"
    } else {
      response = "I'd be happy to help you with that! Local Service Hub provides comprehensive home and business services. Could you tell me more about what you're looking for? You can also call us directly at (555) 123-4567 or visit www.localservicehub.com for more information."
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}

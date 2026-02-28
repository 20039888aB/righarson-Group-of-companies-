"""
Chatbot for Righason Group of Companies
Provides intelligent responses about companies and categories
"""
from .models import Company, Category
import re
import random


class RighasonChatbot:
    def __init__(self):
        try:
            self.companies = list(Company.objects.filter(is_active=True))
            self.categories = list(Category.objects.all())
        except Exception as e:
            print(f"Error loading companies/categories: {e}")
            self.companies = []
            self.categories = []
        self.context = {}
        
    def get_company_by_name(self, query):
        """Find companies by name or partial match"""
        query_lower = query.lower()
        matches = []
        for company in self.companies:
            if query_lower in company.name.lower() or company.name.lower() in query_lower:
                matches.append(company)
        return matches
    
    def get_category_by_name(self, query):
        """Find categories by name"""
        query_lower = query.lower()
        matches = []
        for category in self.categories:
            if query_lower in category.name.lower():
                matches.append(category)
        return matches
    
    def get_company_info(self, company):
        """Get detailed information about a company"""
        category_name = company.category.name if company.category else "Uncategorized"
        info = {
            'name': company.name,
            'category': category_name,
            'description': company.description,
            'short_description': company.short_description or company.description[:150] + '...' if company.description else 'No description available',
        }
        return info
    
    def generate_response(self, user_message):
        """Generate intelligent response based on user input"""
        user_message_lower = user_message.lower().strip()
        
        # Greetings
        greetings = ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening']
        if any(greeting in user_message_lower for greeting in greetings):
            return {
                'message': "Hello! I'm your Righason Group assistant. I can help you learn about our 33 companies across 14 industries. How can I assist you today?",
                'suggestions': ['Tell me about all categories', 'List all companies', 'Agriculture companies']
            }
        
        # Questions about categories
        if any(word in user_message_lower for word in ['category', 'categories', 'industry', 'industries', 'sector', 'sectors']):
            if 'list' in user_message_lower or 'all' in user_message_lower or 'show' in user_message_lower:
                category_list = [f"• {cat.name}" for cat in self.categories]
                return {
                    'message': f"We operate in {len(self.categories)} main categories:\n\n" + "\n".join(category_list),
                    'suggestions': [cat.name for cat in self.categories[:5]]
                }
            else:
                # Find specific category
                for category in self.categories:
                    if category.name.lower() in user_message_lower:
                        companies_in_category = [c for c in self.companies if c.category == category]
                        return {
                            'message': f"{category.name}:\n{category.description or 'No description available'}\n\nWe have {len(companies_in_category)} companies in this category:\n" + "\n".join([f"• {c.name}" for c in companies_in_category]),
                            'suggestions': [c.name for c in companies_in_category[:3]]
                        }
        
        # Questions about companies
        if any(word in user_message_lower for word in ['company', 'companies', 'business', 'businesses', 'tell me about']):
            if 'all' in user_message_lower or 'list' in user_message_lower or 'how many' in user_message_lower:
                return {
                    'message': f"We have {len(self.companies)} active companies across {len(self.categories)} categories. Would you like to know about a specific company or category?",
                    'suggestions': ['Agriculture companies', 'Transport companies', 'Show me categories']
                }
            else:
                # Try to find specific company
                matches = self.get_company_by_name(user_message)
                if matches:
                    company = matches[0]
                    info = self.get_company_info(company)
                    return {
                        'message': f"**{info['name']}**\n\nCategory: {info['category']}\n\n{info['description']}",
                        'suggestions': [f"Tell me about {c.name}" for c in self.companies[:3] if c.id != company.id]
                    }
        
        # Specific company mentions
        for company in self.companies:
            if company.name.lower() in user_message_lower:
                info = self.get_company_info(company)
                return {
                    'message': f"**{info['name']}**\n\nCategory: {info['category']}\n\n{info['description']}\n\nWould you like to know about other companies in {info['category']}?",
                    'suggestions': [c.name for c in self.companies if c.category == company.category and c.id != company.id][:3]
                }
        
        # Questions about agriculture/food
        if any(word in user_message_lower for word in ['agriculture', 'food', 'beef', 'milk', 'oil', 'tea', 'sugar', 'bread', 'rice', 'maize', 'egg', 'pork']):
            ag_category = next((c for c in self.categories if 'agriculture' in c.name.lower() or 'food' in c.name.lower()), None)
            if ag_category:
                companies_in_ag = [c for c in self.companies if c.category == ag_category]
                return {
                    'message': f"Our Agriculture & Food Industry division includes {len(companies_in_ag)} companies:\n\n" + "\n".join([f"• {c.name}" for c in companies_in_ag]) + "\n\nWould you like details on any specific company?",
                    'suggestions': [c.name for c in companies_in_ag[:5]]
                }
        
        # Questions about transport
        if any(word in user_message_lower for word in ['transport', 'airline', 'bus', 'logistics', 'delivery', 'shipping']):
            transport_category = next((c for c in self.categories if 'transport' in c.name.lower()), None)
            if transport_category:
                companies_in_transport = [c for c in self.companies if c.category == transport_category]
                return {
                    'message': f"Our Transport & Logistics division includes:\n\n" + "\n".join([f"• {c.name}" for c in companies_in_transport]),
                    'suggestions': [c.name for c in companies_in_transport]
                }
        
        # Questions about what Righason does
        if any(word in user_message_lower for word in ['what', 'who', 'righason', 'about righason', 'tell me']):
            if 'do' in user_message_lower or 'righason' in user_message_lower:
                return {
                    'message': f"Righason Group of Companies is a diversified business conglomerate with {len(self.companies)} companies across {len(self.categories)} industries. We operate in sectors including Agriculture & Food, Transport & Logistics, Construction, Energy, Finance, Hospitality, and more. Our mission is 'Building a Better Tomorrow'.\n\nHow can I help you learn more about our companies?",
                    'suggestions': ['Show me all categories', 'Tell me about Agriculture', 'List all companies']
                }
        
        # Help/Support
        if any(word in user_message_lower for word in ['help', 'support', 'what can you do', 'assist']):
            return {
                'message': "I can help you with:\n\n• Information about our 33 companies\n• Details about our 14 industry categories\n• Company descriptions and operations\n• Industry-specific information\n\nJust ask me about any company, category, or industry!",
                'suggestions': ['Show categories', 'List companies', 'Tell me about Agriculture']
            }
        
        # Default response with suggestions
        default_responses = [
            "I understand you're looking for information. Could you be more specific? I can tell you about our companies, categories, or specific industries.",
            "That's an interesting question! I specialize in information about Righason Group's companies and categories. What would you like to know?",
            "I'd be happy to help! You can ask me about:\n• Specific companies by name\n• Industry categories\n• Companies in a particular sector\n• General information about Righason Group"
        ]
        
        return {
            'message': random.choice(default_responses),
            'suggestions': ['Show me all categories', 'List all companies', 'Tell me about Agriculture companies', 'What does Righason do?']
        }


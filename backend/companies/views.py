from rest_framework import viewsets
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Category, Company, HeroImage
from .serializers import CategorySerializer, CompanySerializer, HeroImageSerializer
from .chatbot import RighasonChatbot


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def retrieve(self, request, *args, **kwargs):
        try:
            # Get slug from kwargs
            slug = kwargs.get('slug', '')
            print(f"Looking for category with slug: {slug}")
            
            # Try to get category by slug
            try:
                instance = Category.objects.get(slug=slug)
            except Category.DoesNotExist:
                print(f"Category with slug '{slug}' not found. Available slugs:")
                for cat in Category.objects.all()[:5]:
                    print(f"  - {cat.name}: {cat.slug}")
                return Response(
                    {'error': f'Category with slug "{slug}" not found'},
                    status=status.HTTP_404_NOT_FOUND
                )
            
            serializer = self.get_serializer(instance, context={'request': request})
            
            # Get companies in this category
            companies = Company.objects.filter(category=instance, is_active=True).order_by('order', 'name')
            companies_serializer = CompanySerializer(companies, many=True, context={'request': request})
            
            response_data = serializer.data
            response_data['companies'] = companies_serializer.data
            
            print(f"Successfully retrieved category: {instance.name} with {len(companies)} companies")
            
            return Response(response_data)
        except Exception as e:
            import traceback
            print(f"Error retrieving category: {str(e)}")
            print(traceback.format_exc())
            return Response(
                {'error': f'Category not found: {str(e)}'},
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=True, methods=['get'])
    def companies(self, request, slug=None):
        category = self.get_object()
        companies = Company.objects.filter(category=category, is_active=True)
        serializer = CompanySerializer(companies, many=True, context={'request': request})
        return Response(serializer.data)


class CompanyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Company.objects.filter(is_active=True)
    serializer_class = CompanySerializer
    lookup_field = 'slug'

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, context={'request': request})
        return Response(serializer.data)

    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        return response


class HeroImageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = HeroImage.objects.filter(is_active=True)
    serializer_class = HeroImageSerializer

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context


@api_view(['POST'])
def chatbot_view(request):
    """Chatbot API endpoint"""
    try:
        user_message = request.data.get('message', '').strip()
        
        if not user_message:
            return Response(
                {'error': 'Message is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            chatbot = RighasonChatbot()
            response = chatbot.generate_response(user_message)
            
            # Ensure response has the correct structure
            if not isinstance(response, dict):
                response = {'message': str(response), 'suggestions': []}
            
            if 'message' not in response:
                response['message'] = 'I received your message but could not generate a proper response.'
            
            if 'suggestions' not in response:
                response['suggestions'] = []
            
            return Response(response, status=status.HTTP_200_OK)
            
        except Exception as chatbot_error:
            import traceback
            print(f"Chatbot error: {str(chatbot_error)}")
            print(traceback.format_exc())
            return Response(
                {
                    'error': f'An error occurred in chatbot processing: {str(chatbot_error)}',
                    'message': 'I encountered an issue processing your request. Please try rephrasing your question.'
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
    except Exception as e:
        import traceback
        print(f"API error: {str(e)}")
        print(traceback.format_exc())
        return Response(
            {
                'error': f'An error occurred: {str(e)}',
                'message': 'I encountered a server error. Please try again later.'
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


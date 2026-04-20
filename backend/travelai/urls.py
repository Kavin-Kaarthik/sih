from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse, HttpResponseRedirect

def health(_request):
    return JsonResponse({"status": "ok"})

def root(_request):
    return HttpResponseRedirect('/api/')

urlpatterns = [
    path('', root),
    path('api/health/', health),
    path('admin/', admin.site.urls),
    path('api/users/', include('apps.users.urls')),
    path('api/vendors/', include('apps.vendors.urls')),
    path('api/poi/', include('apps.poi.urls')),
    path('api/tours/', include('apps.tours.urls')),
    path('api/quizzes/', include('apps.quizzes.urls')),
    path('api/community/', include('apps.community.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/recommendations/', include('apps.recommendations.urls')),
    path('api/sustainability/', include('apps.sustainability.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)


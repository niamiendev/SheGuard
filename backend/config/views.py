import os
from django.http import JsonResponse
from django.conf import settings

def diagnostic(request):
    return JsonResponse({
        "debug": settings.DEBUG,
        "allowed_hosts": settings.ALLOWED_HOSTS,
        "vercel_env": os.environ.get("VERCEL_ENV"),
    })
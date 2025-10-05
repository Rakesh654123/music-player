# musicplayer_project/settings.py

import os
from pathlib import Path

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent


# SECURITY WARNING: keep the secret key used in production secret!
# NOTE: Replace this with a strong, complex key for production!
SECRET_KEY = 'django-insecure-some-temporary-key-for-now' 

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True 

# IMPORTANT: Change DEBUG to False and update ALLOWED_HOSTS for deployment
ALLOWED_HOSTS = ['127.0.0.1', 'localhost', 'yourusername.pythonanywhere.com'] # <-- UPDATE THIS FOR DEPLOYMENT


# Application definition

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Your Apps
    'music', 
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'musicplayer_project.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                
                # Context Processor for MEDIA_URL (Optional, but useful if you created it)
                # 'music.context_processors.media_url_processor', 
                
                # Since you passed MEDIA_URL in the view, this line is optional.
                # If you use the context processor method, ensure it's here.
            ],
        },
    },
]

WSGI_APPLICATION = 'musicplayer_project.wsgi.application'


# Database
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}


# Password validation
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True


# --- STATIC FILE CONFIGURATION (FOR CSS/JS/ETC.) ---

# 1. URL for static files (how browser requests them)
STATIC_URL = '/static/'

# 2. **CRITICAL FIX:** Directory where 'collectstatic' will put all files for production.
STATIC_ROOT = BASE_DIR / 'staticfiles'


# --- MEDIA FILE CONFIGURATION (FOR UPLOADED SONGS/ALBUM ART) ---

# 1. URL for media files (how browser requests user-uploaded files)
MEDIA_URL = '/media/'

# 2. Directory where uploaded files are stored on the server
MEDIA_ROOT = BASE_DIR / 'media'


# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
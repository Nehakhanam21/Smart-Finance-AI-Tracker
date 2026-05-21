
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.contrib.auth.models import User
from django.db.models import Sum
from django.db.models.functions import TruncMonth

from django.core.mail import send_mail

import random

from .models import Transaction, Profile
from .serializers import (
    TransactionSerializer,
    ProfileSerializer,
)

# =========================================
# REGISTER
# =========================================

@api_view(['POST'])
def register(request):

    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email')

    if User.objects.filter(username=username).exists():

        return Response({
            "error": "Username already exists"
        })

    User.objects.create_user(
        username=username,
        password=password,
        email=email
    )

    return Response({
        "message": "User created successfully"
    })


# =========================================
# TRANSACTIONS
# =========================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def transactions(request):

    # GET
    if request.method == 'GET':

        data = Transaction.objects.filter(
            user=request.user
        )

        serializer = TransactionSerializer(
            data,
            many=True
        )

        return Response(serializer.data)

    # POST
    elif request.method == 'POST':

        serializer = TransactionSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(
                user=request.user
            )

            return Response(serializer.data)

        return Response(serializer.errors)


# =========================================
# UPDATE + DELETE
# =========================================

@api_view(['PUT', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticated])
def transaction_detail(request, pk):

    transaction = Transaction.objects.get(
        id=pk,
        user=request.user
    )

    # UPDATE
    if request.method in ['PUT', 'PATCH']:

        serializer = TransactionSerializer(
            transaction,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(serializer.errors)

    # DELETE
    elif request.method == 'DELETE':

        transaction.delete()

        return Response({
            "message": "Deleted successfully"
        })


# =========================================
# SUMMARY
# =========================================

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def summary(request):

    income = Transaction.objects.filter(
        user=request.user,
        type='income'
    ).aggregate(Sum('amount'))

    expense = Transaction.objects.filter(
        user=request.user,
        type='expense'
    ).aggregate(Sum('amount'))

    return Response({

        "total_income":
            income['amount__sum'] or 0,

        "total_expense":
            expense['amount__sum'] or 0,

        "balance":
            (income['amount__sum'] or 0)
            -
            (expense['amount__sum'] or 0)
    })


# =========================================
# ANALYTICS
# =========================================

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def analytics(request):

    transactions = Transaction.objects.filter(
        user=request.user,
        type='expense'
    )

    monthly = (
        transactions
        .annotate(month=TruncMonth('date'))
        .values('month', 'type')
        .annotate(total=Sum('amount'))
        .order_by('month')
    )

    category = (
        transactions
        .values('category')
        .annotate(total=Sum('amount'))
        .order_by('-total')
    )

    return Response({
        "monthly": monthly,
        "category": category
    })


# =========================================
# PROFILE
# =========================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def profile(request):

    profile, created = Profile.objects.get_or_create(
        user=request.user
    )

    # UPDATE PROFILE
    if request.method == 'POST':

        serializer = ProfileSerializer(
            profile,
            data=request.data,
            partial=True,
            context={'request': request}
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(serializer.errors)

    # GET PROFILE
    serializer = ProfileSerializer(
        profile,
        context={'request': request}
    )

    return Response(serializer.data)




# =========================
# FORGOT PASSWORD
# =========================

otp_storage = {}

@api_view(['POST'])
def forgot_password(request):

    email = request.data.get('email')

    # CHECK USER
    user = User.objects.filter(
        email=email
    ).first()

    if not user:

        return Response({
            "error": "Email not found"
        })

    # GENERATE OTP
    otp = random.randint(100000, 999999)

    # SAVE OTP
    otp_storage[email] = otp

    # SEND EMAIL
    send_mail(
        "Password Reset OTP",

        f"Your OTP is: {otp}",

        settings.EMAIL_HOST_USER,

        [email],

        fail_silently=False,
    )

    return Response({
        "message": "OTP sent successfully"
    })

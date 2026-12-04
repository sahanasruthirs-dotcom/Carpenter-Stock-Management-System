from django.shortcuts import render


def index(request):
    context = {
        'headers': ['Invoice #', 'Customer', 'Issued Date', 'Amount', 'Payment Status'],
        'rows': [],
    }
    return render(request, 'invoices/index.html', context)

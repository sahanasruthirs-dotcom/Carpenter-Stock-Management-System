from django.shortcuts import render


def index(request):
    context = {
        'headers': ['Sale #', 'Date', 'Customer', 'Total Amount', 'Status'],
        'rows': [],
    }
    return render(request, 'sales/index.html', context)

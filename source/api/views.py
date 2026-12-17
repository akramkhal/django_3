import json
import math
import operator

from django.http import HttpResponse, HttpResponseNotAllowed, JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie


@ensure_csrf_cookie
def get_token_view(request, *args, **kwargs):
    if request.method == 'GET':
        return HttpResponse()
    return HttpResponseNotAllowed(['GET'])


def is_number(value):
    if isinstance(value, bool):
        return False
    if isinstance(value, int):
        return True
    if isinstance(value, float):
        return math.isfinite(value)
    return False


def error_response(message):
    return JsonResponse({'error': message}, status=400)


def calculate(request, action):
    if request.method != 'POST':
        return HttpResponseNotAllowed(['POST'])

    if not request.body:
        return error_response('No data provided!')

    try:
        data = json.loads(request.body)
    except ValueError:
        return error_response('Invalid JSON!')

    if not isinstance(data, dict):
        return error_response('Data must be an object with keys A and B!')

    a = data.get('A')
    b = data.get('B')
    if not is_number(a) or not is_number(b):
        return error_response('A and B must be numbers!')

    try:
        answer = action(a, b)
    except ZeroDivisionError:
        return error_response('Division by zero!')
    except OverflowError:
        return error_response('The result is too large!')

    if not is_number(answer):
        return error_response('The result is too large!')

    return JsonResponse({'answer': answer})


def add_view(request, *args, **kwargs):
    return calculate(request, operator.add)


def subtract_view(request, *args, **kwargs):
    return calculate(request, operator.sub)


def multiply_view(request, *args, **kwargs):
    return calculate(request, operator.mul)


def divide_view(request, *args, **kwargs):
    return calculate(request, operator.truediv)

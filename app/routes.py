# app/routes.py
from flask import Blueprint, render_template, jsonify
from . import db

main = Blueprint('main', __name__)

@main.route('/')
def index():
    return render_template('index.html')

@main.route('/api/quality-score')
def get_quality_score():
    # Sample data - replace with actual database queries
    data = {
        'times': ['05:30 PM', '09:50 PM', '10:30 PM', '10:50 PM', '10:51 PM', 
                 '10:55 PM', '10:56 PM', '10:57 PM', '10:57 PM', '10:58 PM'],
        'scores': [85, 78, 92, 88, 76, 82, 79, 85, 87, 89]
    }
    return jsonify(data)

@main.route('/api/live-alerts')
def get_live_alerts():
    alerts = [
        {
            'title': 'Instant Cloud 3nm',
            'value': 2.8,
            'spec_limit': 5,
            'status': 'in-spec'
        },
        {
            'title': 'External Discoloration Out of Spec',
            'value': 4.92,
            'spec_limit': 5,
            'status': 'warning'
        },
        {
            'title': 'Unclearable Colour Out of Spec',
            'value': 2.18,
            'spec_limit': 2,
            'status': 'out-of-spec'
        }
    ]
    return jsonify(alerts)

@main.route('/api/quality-metrics')
def get_quality_metrics():
    metrics = [
        {'name': 'Unclearable Colour', 'value': 0.8, 'spec': '< 2%', 'status': 'in-spec'},
        {'name': 'Breakage', 'value': 15.1, 'spec': '< 20', 'status': 'in-spec'},
        {'name': 'Internal Discoloration', 'value': 3.2, 'spec': '< 5%', 'status': 'in-spec'},
        {'name': 'Complete Chip', 'value': 79.3, 'spec': '> 80%', 'status': 'warning'},
        {'name': 'External Discoloration', 'value': 2.2, 'spec': '< 5%', 'status': 'in-spec'},
        {'name': 'Seasoning Coverage', 'value': 81.0, 'spec': '> 80', 'status': 'in-spec'},
        {'name': 'Green Colour', 'value': 0.6, 'spec': '< 2%', 'status': 'in-spec'},
        {'name': 'Oversize Chip', 'value': 1.8, 'spec': '< 5%', 'status': 'in-spec'}
    ]
    return jsonify(metrics)

@main.route('/api/defect-trends')
def get_defect_trends():
    trends = {
        'times': ['09:50 PM', '10:50 PM', '10:55 PM', '10:57 PM'],
        'defects': {
            'Breakage': [85, 92, 95, 97],
            'ED': [75, 78, 80, 81],
            'Green': [65, 72, 85, 89],
            'ID': [92, 96, 99, 101],
            'Oversize': [110, 115, 120, 126],
            'UC': [125, 130, 135, 136]
        }
    }
    return jsonify(trends)
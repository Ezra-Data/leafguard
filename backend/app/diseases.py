"""
LeafGuard - Disease Information Lookup
Built by Ezra
"""

import json, os

_DATA_PATH = os.path.join(os.path.dirname(__file__), 'diseases_data.json')

with open(_DATA_PATH) as f:
    DISEASES = json.load(f)


def get_treatment(disease_name: str, language: str = 'en') -> str:
    """Return treatment text for a disease in the given language."""
    # Try exact match first, then partial match
    info = DISEASES.get(disease_name)
    if not info:
        for key in DISEASES:
            if key.lower().replace(' ', '_') in disease_name.lower().replace(' ', '_'):
                info = DISEASES[key]
                break

    if not info:
        if language == 'sw':
            return "Wasiliana na mtaalamu wa kilimo wa karibu nawe kwa matibabu sahihi."
        return "Please consult your nearest agricultural extension officer for treatment."

    if language == 'sw':
        return f"{info['treatment_sw']}\n\nMatibabu ya asili: {info['organic_sw']}"
    return f"{info['treatment_en']}\n\nOrganic option: {info['organic_en']}"


def get_disease_info(disease_name: str) -> dict:
    """Return full disease info dict."""
    return DISEASES.get(disease_name, {})

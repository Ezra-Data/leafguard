"""
LeafGuard - Claude AI Agent for Treatment Advice
Built by Ezra
"""

import os

def get_ai_advice(disease_name: str, plant_type: str, language: str = 'en') -> str:
    """Get AI-powered agricultural advice from Claude."""
    try:
        import anthropic
        api_key = os.getenv('ANTHROPIC_API_KEY')
        if not api_key:
            return _fallback_advice(disease_name, language)

        client = anthropic.Anthropic(api_key=api_key)
        lang_instruction = (
            'Respond entirely in Kiswahili.' if language == 'sw'
            else 'Respond in English.'
        )

        prompt = f"""You are LeafGuard, an agricultural expert AI built to help Kenyan farmers.
A farmer has a {plant_type} plant diagnosed with: {disease_name}.

Provide practical advice in this exact structure:
1. **Cause** - What causes this disease
2. **Symptoms** - What to look for
3. **Organic Treatment** - Natural/cheap remedies available in Kenya
4. **Chemical Treatment** - Specific fungicide/pesticide names available in Kenya
5. **Prevention** - How to prevent future outbreaks

{lang_instruction}
Keep it concise and practical for small-scale Kenyan farmers. Maximum 300 words."""

        message = client.messages.create(
            model='claude-sonnet-4-20250514',
            max_tokens=600,
            messages=[{'role': 'user', 'content': prompt}]
        )
        return message.content[0].text

    except Exception as e:
        print(f"AI Agent error: {e}")
        return _fallback_advice(disease_name, language)


def _fallback_advice(disease_name: str, language: str) -> str:
    """Fallback when API is unavailable."""
    if language == 'sw':
        return (f"Ugonjwa uligunduliwa: {disease_name}. "
                "Tafadhali wasiliana na mtaalamu wa kilimo wa karibu nawe kwa ushauri zaidi. "
                "Ondoa majani yaliyoathirika na tumia dawa ya kuvu inayofaa.")
    return (f"Disease detected: {disease_name}. "
            "Please consult your nearest agricultural extension officer. "
            "Remove infected leaves and apply appropriate fungicide.")

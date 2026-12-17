"""Branding: the agent is Star Service Network-branded.

Written/display text and lines spoken verbatim by TTS both use the full name
"Star Service Network" (it needs no phonetic respelling).
"""

import agent
from agent import ServiceAdvisorAgent


def test_company_name_is_star_service_network() -> None:
    assert agent.COMPANY_NAME == "Star Service Network"


def test_greeting_thanks_caller_for_calling_star_service_network() -> None:
    assert "Thank you for calling Star Service Network" in agent.FIXED_GREETING
    assert "Midas" not in agent.FIXED_GREETING
    assert "Mydas" not in agent.FIXED_GREETING


def test_no_old_brands_left_in_agent_instructions() -> None:
    text = ServiceAdvisorAgent().instructions
    assert "pep boys" not in text.lower()
    assert "midas" not in text.lower()
    assert "mydas" not in text.lower()
    # The new brand should be present in the persona instructions.
    assert "Star Service Network" in text

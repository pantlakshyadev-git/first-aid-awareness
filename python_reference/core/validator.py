class DataValidator:
    """Validate bundled educational content before the app uses it."""

    def __init__(self, kb):
        self.kb = kb

    @staticmethod
    def _check_unique(items, label):
        ids = [item.get("id", "") for item in items]
        if len(ids) != len(set(ids)):
            raise ValueError(f"Duplicate {label} IDs")

    def validate(self):
        situations = self.kb.situations()
        sources = self.kb.sources()
        lessons = self.kb.lessons()
        kits = self.kb.kits()
        quiz_questions = self.kb.quiz_questions()

        for items, label in (
            (sources, "source"),
            (situations, "situation"),
            (lessons, "lesson"),
            (kits, "kit item"),
        ):
            self._check_unique(items, label)

        source_ids = {source.get("id") for source in sources}
        for source in sources:
            if not source.get("id") or not source.get("organization") or not source.get("title"):
                raise ValueError(f"Incomplete source: {source.get('id', '')}")

        for situation in situations:
            sid = situation.get("id", "")
            if not sid or not situation.get("title"):
                raise ValueError("Situation is missing its ID or title")
            questions = situation.get("questions", [])
            pathways = situation.get("pathways", [])
            if not questions or not pathways:
                raise ValueError(f"Incomplete situation: {sid}")

            question_ids = [question.get("id", "") for question in questions]
            if len(question_ids) != len(set(question_ids)):
                raise ValueError(f"Duplicate question IDs in {sid}")

            options = {}
            for question in questions:
                qid = question.get("id", "")
                choices = question.get("options", [])
                if not qid or not question.get("text"):
                    raise ValueError(f"Incomplete question in {sid}")
                values = [choice.get("value", "") for choice in choices]
                if len(choices) < 2 or any(not choice.get("label") or not choice.get("value") for choice in choices):
                    raise ValueError(f"Invalid options in {sid}/{qid}")
                if len(values) != len(set(values)):
                    raise ValueError(f"Duplicate option values in {sid}/{qid}")
                options[qid] = set(values)

            pathway_ids = [pathway.get("id", "") for pathway in pathways]
            if len(pathway_ids) != len(set(pathway_ids)):
                raise ValueError(f"Duplicate pathway IDs in {sid}")
            pathway_id_set = set(pathway_ids)
            if situation.get("default_pathway") not in pathway_id_set:
                raise ValueError(f"Bad default pathway in {sid}")

            for pathway in pathways:
                pid = pathway.get("id", "")
                if not pid or not pathway.get("title") or not pathway.get("guidance") or any(
                    not step for step in pathway.get("guidance", [])
                ):
                    raise ValueError(f"Incomplete guidance in {sid}/{pid}")

            for rule in situation.get("rules", []):
                if rule.get("pathway") not in pathway_id_set:
                    raise ValueError(f"Unknown pathway in {sid}")
                for qid, value in rule.get("conditions", {}).items():
                    if qid not in options:
                        raise ValueError(f"Unknown question in rule for {sid}")
                    if value not in options[qid]:
                        raise ValueError(f"Unknown answer '{value}' in rule for {sid}")

            source_refs = situation.get("source_ids", [])
            if len(source_refs) != len(set(source_refs)):
                raise ValueError(f"Duplicate source references in {sid}")
            for source_id in source_refs:
                if source_id not in source_ids:
                    raise ValueError(f"Unknown source '{source_id}' in {sid}")

        for lesson in lessons:
            lid = lesson.get("id", "")
            if not lid or not lesson.get("title") or not lesson.get("summary"):
                raise ValueError(f"Incomplete lesson: {lid}")
            sections = lesson.get("sections", [])
            if not sections or any(
                len(section) != 2 or any(not text.strip() for text in section)
                for section in sections
            ):
                raise ValueError(f"Invalid sections in lesson {lid}")

        for item in kits:
            if not item.get("id") or not item.get("name") or not item.get("purpose"):
                raise ValueError(f"Incomplete kit item: {item.get('id', '')}")

        for index, question in enumerate(quiz_questions, start=1):
            choices = question.get("options", [])
            if not question.get("category") or not question.get("question"):
                raise ValueError(f"Incomplete quiz question {index}")
            if len(choices) < 2 or any(not choice for choice in choices):
                raise ValueError(f"Invalid options in quiz question {index}")
            if len(choices) != len(set(choices)):
                raise ValueError(f"Duplicate options in quiz question {index}")
            if question.get("answer") not in choices:
                raise ValueError(f"Quiz answer not in options: {question.get('question')}")
            if not question.get("explanation"):
                raise ValueError(f"Missing explanation: {question.get('question')}")

        return True

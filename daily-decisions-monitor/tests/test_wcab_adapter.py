"""Regression tests for the California WCAB listing adapter."""
import unittest

from monitor import candidate_links


class WCABAdapterTests(unittest.TestCase):
    def test_extracts_pdf_case_name_and_decision_date(self):
        source = {
            "id": "ca-wcab",
            "url": "https://www.dir.ca.gov/WCAB/wcab-Decisions.htm",
            "name": "WCAB Panel Decisions",
        }
        html = """
        <html><body><table>
          <tr><td>12/04/2026</td><td><a href="Panel-Decisions-2026/Smith-ADJ123.pdf">Smith v. Employer</a></td></tr>
          <tr><td>12/03/2026</td><td><a href="Panel-Decisions-2026/Jones-ADJ456.pdf">Jones v. Employer</a></td></tr>
          <tr><td>12/02/2026</td><td><a href="/about.html">About the WCAB</a></td></tr>
        </table></body></html>
        """
        results = candidate_links(source, html)
        self.assertEqual(len(results), 2)
        self.assertEqual(results[0]["title"], "Smith v. Employer")
        self.assertEqual(results[0]["decision_date"], "2026-12-04")
        self.assertEqual(
            results[0]["url"],
            "https://www.dir.ca.gov/WCAB/Panel-Decisions-2026/Smith-ADJ123.pdf",
        )

    def test_non_wcab_sources_keep_generic_discovery(self):
        source = {
            "id": "other-source",
            "url": "https://example.gov/decisions",
            "name": "Other source",
        }
        html = '<a href="/2026/opinion.pdf">Opinion 2026-1</a>'
        results = candidate_links(source, html)
        self.assertEqual(len(results), 1)
        self.assertIsNone(results[0]["decision_date"])


if __name__ == "__main__":
    unittest.main()

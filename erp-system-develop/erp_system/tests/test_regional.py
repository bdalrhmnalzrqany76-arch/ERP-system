import frappe

import erp_system
from erp_system.tests.utils import ERPSystemTestSuite


@erp_system.allow_regional
def test_method():
	return "original"


class TestInit(ERPSystemTestSuite):
	def test_regional_overrides(self):
		frappe.flags.country = "Maldives"
		self.assertEqual(test_method(), "original")

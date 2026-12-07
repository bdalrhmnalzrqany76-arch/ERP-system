from erp_system.tests.utils import ERPSystemTestSuite
from erp_system.utilities.activation import get_level


class TestActivation(ERPSystemTestSuite):
	def test_activation(self):
		site_info = {"activation": {"activation_level": 0, "sales_data": []}}
		levels = get_level(site_info)
		self.assertTrue(levels)

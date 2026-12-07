# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and Contributors
# See license.txt

import frappe

from erp_system.selling.doctype.sales_order.test_sales_order import make_sales_order
from erp_system.stock.doctype.item.test_item import make_item
from erp_system.stock.report.items_to_be_requested.items_to_be_requested import execute
from erp_system.tests.utils import ERPSystemTestSuite


class TestItemsToBeRequested(ERPSystemTestSuite):
	def test_disabled_items_are_not_listed(self):
		item = make_item(properties={"is_stock_item": 1}).name
		make_sales_order(item_code=item, qty=3, warehouse="Stores - _TC")
		data = execute(frappe._dict())[1]
		self.assertIn(item, [row.get("item_code") for row in data])

		frappe.db.set_value("Item", item, "disabled", 1)

		data = execute(frappe._dict())[1]

		self.assertNotIn(item, [row.get("item_code") for row in data])

// Copyright (c) 2015, Frappe Technologies Pvt. Ltd. and Contributors
// License: GNU General Public License v3. See license.txt

erp_system.accounts.taxes.setup_tax_validations("Sales Taxes and Charges Template");
erp_system.accounts.taxes.setup_tax_filters("Sales Taxes and Charges");

frappe.ui.form.on("Sales Taxes and Charges Template", {
	setup: function (frm) {
		frm.cscript.tax_table = "Sales Taxes and Charges";
	},
});

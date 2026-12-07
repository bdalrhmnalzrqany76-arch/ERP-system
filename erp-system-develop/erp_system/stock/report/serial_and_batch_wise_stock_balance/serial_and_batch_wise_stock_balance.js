frappe.query_reports["Serial and Batch Wise Stock Balance"] = {
	...erp_system.get_stock_balance_report_settings(),
	initial_depth: 0,
	export_hidden_cols: true,

	formatter: function (value, row, column, data, default_formatter) {
		const stock_balance_formatter = erp_system.get_stock_balance_report_settings().formatter;
		if (column.serial_batch) {
			return erp_system.utils.format_serial_batch_number(value, row, column, data, default_formatter);
		}

		return stock_balance_formatter(value, row, column, data, default_formatter);
	},

	after_datatable_render: function () {
		const filters = frappe.query_report.get_values();

		frappe
			.xcall(
				"erp_system.stock.report.serial_and_batch_wise_stock_balance.serial_and_batch_wise_stock_balance.has_stock_closing_entry_before",
				{ company: filters.company, from_date: filters.from_date }
			)
			.then((has_closing_entry) => {
				if (has_closing_entry) {
					frappe.show_alert({
						message: __(
							"Stock Closing Entry is ignored in this report. Balances are computed from the full stock ledger."
						),
						indicator: "orange",
					});
				}
			});
	},
};

erp_system.utils.add_inventory_dimensions("Serial and Batch Wise Stock Balance", 8);

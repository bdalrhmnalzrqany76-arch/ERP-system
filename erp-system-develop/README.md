<div align="center">
	<img src="./erp_system/public/images/v16/erp_system.svg" alt="ERP SYSTEM Logo" height="80px" width="80px"/>
	<h2>ERP SYSTEM</h2>
	<p align="center">
		<p>Open source ERP for accounting, stock, selling, buying, manufacturing, projects, assets and CRM.</p>
	</p>
</div>

## ERP SYSTEM

ERP SYSTEM by **ABDELRHMAN ALZORQANY** is a full-featured, web-based ERP that covers the daily operations of a business: invoicing, stock tracking, HR, manufacturing, projects and more.

It is built on the Frappe Framework (Python and JavaScript), which is a required dependency, and is released under the GNU General Public License v3. See `license.txt`.

## Installation

Use the Frappe `bench` tool to install the framework and its dependencies (MariaDB or PostgreSQL, Redis, Node.js, Python), then add the app to a bench:

```sh
bench init --skip-redis-config-generation frappe-bench
cd frappe-bench
bench new-site erp.localhost
bench get-app <path-to-this-repository>
bench --site erp.localhost install-app erp_system
bench start
```

Open `http://erp.localhost:8000` and log in as `Administrator`. After changing code run `bench --site erp.localhost migrate` and `bench clear-cache`.

## Contact

ABDELRHMAN ALZORQANY: [bdalrhmnalzrqany76@gmail.com](mailto:bdalrhmnalzrqany76@gmail.com)

## License

GNU General Public License v3. See `license.txt` for details.

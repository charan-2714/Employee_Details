/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/capgemini/employee/test/integration/AllJourneys"
], function () {
	QUnit.start();
});

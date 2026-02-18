/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["fullstackproject1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});

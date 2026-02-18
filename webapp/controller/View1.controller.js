sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast"
], (Controller,Fragment,MessageToast) => {
    "use strict";

    return Controller.extend("fullstackproject1.controller.View1", {
        onInit() {
        },

        onItemPress: function(oEvent){
            const oSelectedItem = oEvent.getParameter("listItem");
            const oContext = oSelectedItem.getBindingContext();

            this._openEmployeeDialog(oContext);
        },

        _openEmployeeDialog: async function (oContext) {
            const oView = this.getView();

            if (!this._oEmployeeDialog) {
                this._oEmployeeDialog = await Fragment.load({
                    id: oView.getId(),
                    name: "fullstackproject1.Fragments.employee-form",
                    controller: this
                });
                oView.addDependent(this._oEmployeeDialog);
            }

            this._oEmployeeDialog.setBindingContext(oContext);
            this._setEditMode(false);
            this._oEmployeeDialog.open();
        },

        onCloseDialog: function () {
            this._oEmployeeDialog.close();
        },

        onEditPress : function () {
			this._setEditMode(true);
		},

        onCancelPress : function () {
			const oModel = this.getView().getModel();
            oModel.resetChanges();
            this._setEditMode(false);
		},

        onSavePress : function () {
			const oModel = this.getView().getModel();
            oModel.submitChanges({
                success: () => {
                    MessageToast.show("Employee updated successfully");
                    this._setEditMode(false);
                },
                error: () => {
                    MessageToast.show("Update failed");
                }
            });
		},

        _setEditMode : function (bEdit) {
			this.byId("editBtn").setVisible(!bEdit);
			this.byId("saveBtn").setVisible(bEdit);
			this.byId("cancelBtn").setVisible(bEdit);

			this.byId("employeeForm").setEditable(bEdit);
		}
    });
});
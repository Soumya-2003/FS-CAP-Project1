sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast"
], (Controller,Fragment,MessageToast) => {
    "use strict";

    return Controller.extend("fullstackproject1.controller.View1", {
        onInit() {
            const oUIModel = new sap.ui.model.json.JSONModel({
                editMode: false
            });
            this.getView().setModel(oUIModel, "ui");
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
            oModel.resetChanges("employeeUpdate");
            this._setEditMode(false);
		},

        onSavePress : function () {
			const oModel = this.getView().getModel();
            oModel.submitBatch("employeeUpdate")
                  .then(() => {
                        MessageToast.show("Employee updated successfully");
                        this._setEditMode(false);
                  })
                  .catch((oError) => {
                        MessageToast.show("Update failed");
                        console.error(oError);
                  })
		},

        _setEditMode : function (bEdit) {
			this.getView().getModel("ui").setProperty("/editMode", bEdit);

            this.byId("editBtn").setVisible(!bEdit);
            this.byId("saveBtn").setVisible(bEdit);
            this.byId("cancelBtn").setVisible(bEdit);
		}
    });
});
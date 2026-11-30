import BaseModel from '#models/base/baseModel.ts';
import BankAccount, {BankAccountSnapshotParams} from "#models/BankAccount.ts";
import FacilityField, { FacilityFieldSnapshotParams } from '#models/FacilityField.ts';
import FacilityRequest, { FacilityRequestSnapshotParams } from '#models/FacilityRequest.ts';

export interface BankAccountFacilityConstructorParams {
    id: string;
    value: string;
    createdAt: Date;
    updatedAt: Date;
    bankAccountId: string;
    facilityFieldId: string;
    facilityRequestId: string;
}

export interface BankAccountFacilitySnapshotParams {
    id: string;
    value: string;
    createdAt: Date;
    updatedAt: Date;
    bankAccountId: string;
    facilityFieldId: string;
    facilityRequestId: string;
    bankAccount?: BankAccountSnapshotParams;
    facilityField?: FacilityFieldSnapshotParams;
    facilityRequest?: FacilityRequestSnapshotParams;
}

class BankAccountFacility extends BaseModel {
    private _value!: string;
    private _createdAt!: Date;
    private _updatedAt!: Date;
    private _bankAccountId!: string;
    private _facilityFieldId!: string;
    private _facilityRequestId!: string;
    private _bankAccount?: BankAccount;
    private _facilityField?: FacilityField;
    private _facilityRequest?: FacilityRequest;

    constructor() {
      super();
    };

    static create(params: BankAccountFacilityConstructorParams): BankAccountFacility {
        const bankAccountFacility = new BankAccountFacility();

        if (params?.id) {
            bankAccountFacility.id = params?.id;
        }

        bankAccountFacility.value = params.value;
        bankAccountFacility.createdAt = params.createdAt;
        bankAccountFacility.updatedAt = params.updatedAt;
        bankAccountFacility.bankAccountId = params.bankAccountId;
        bankAccountFacility.facilityFieldId = params.facilityFieldId;
        bankAccountFacility.facilityRequestId = params.facilityRequestId;

        return bankAccountFacility;
    };

    static createFromSnapshot(snapshot: BankAccountFacilitySnapshotParams): BankAccountFacility {
        const bankAccountFacility = new BankAccountFacility();

        bankAccountFacility.id = snapshot.id;
        bankAccountFacility.value = snapshot.value;
        bankAccountFacility.createdAt = snapshot.createdAt;
        bankAccountFacility.updatedAt = snapshot.updatedAt;
        bankAccountFacility.bankAccountId = snapshot.bankAccountId;
        bankAccountFacility.facilityFieldId = snapshot.facilityFieldId;
        bankAccountFacility.facilityRequestId = snapshot.facilityRequestId;
        bankAccountFacility.bankAccount = snapshot.bankAccount && BankAccount.createFromSnapshot(snapshot.bankAccount);
        bankAccountFacility.facilityField = snapshot.facilityField && FacilityField.createFromSnapshot(snapshot.facilityField);
        bankAccountFacility.facilityRequest = snapshot.facilityRequest && FacilityRequest.createFromSnapshot(snapshot.facilityRequest);

        return bankAccountFacility;
    };

    public get value() {
        return this._value;
    };
    public set value(value) {
        this._value = value;
    };

    public get createdAt() {
        return this._createdAt;
    };
    public set createdAt(value) {
        this._createdAt = value;
    };

    public get updatedAt() {
        return this._updatedAt;
    };
    public set updatedAt(value) {
        this._updatedAt = value;
    };

    public get bankAccountId() {
        return this._bankAccountId;
    };
    public set bankAccountId(value) {
        this._bankAccountId = value;
    };

    public get facilityFieldId() {
        return this._facilityFieldId;
    };
    public set facilityFieldId(value) {
        this._facilityFieldId = value;
    };

    public get facilityRequestId() {
      return this._facilityRequestId;
    };
    public set facilityRequestId(value) {
      this._facilityRequestId = value;
    };

    public get bankAccount() {
        return this._bankAccount;
    };
    public set bankAccount(value) {
        this._bankAccount = value;
    };

    public get facilityField() {
        return this._facilityField;
    };
    public set facilityField(value) {
        this._facilityField = value;
    };

    public get facilityRequest() {
      return this._facilityRequest;
    };
    public set facilityRequest(value) {
      this._facilityRequest = value;
    };
}

export default BankAccountFacility;
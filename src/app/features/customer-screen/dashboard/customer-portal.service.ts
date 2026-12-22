import { Injectable, inject } from '@angular/core';
import { CommonService } from '../../../core/globals/common.service';
import { CustomerPortal_url } from '../../../core/globals/global-api';
import { Account, Beneficiary, NewBeneficiary, Profile, Transaction, TransactionFilter } from '../../../core/models/response';

@Injectable({
  providedIn: 'root',
})
export class CustomerPortalService {
  private api = inject(CommonService);

  profile() {
    return this.api.get<Profile>(CustomerPortal_url.profile);
  }

  accounts() {
    return this.api.get<Account[]>(CustomerPortal_url.accounts);
  }

  transactions(filter: TransactionFilter) {
    const params = new URLSearchParams();
    if (filter.accountNumber) params.append('accountNumber', filter.accountNumber);
    if (filter.transactionType) params.append('transactionType', filter.transactionType);
    if (filter.fromDate) params.append('fromDate', filter.fromDate);
    if (filter.toDate) params.append('toDate', filter.toDate);
    return this.api.get<Transaction[]>(`${CustomerPortal_url.transactions}?${params.toString()}`);
  }

  beneficiaries() {
    return this.api.get<Beneficiary[]>(CustomerPortal_url.beneficiaries);
  }

  addBeneficiary(body: NewBeneficiary) {
    return this.api.post(CustomerPortal_url.beneficiaries, body);
  }
}

import {
	AccountServiceClient,
	GetAccountRequest
} from '@arasaka-cinema/contracts/gen/account'
import type { OnModuleInit } from '@nestjs/common'
import { Inject } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'

export class AccountClientGrpc implements OnModuleInit {
	private accountService: AccountServiceClient

	public constructor(
		@Inject('ACCOUNT_PACKAGE') private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.accountService =
			this.client.getService<AccountServiceClient>('AccountService')
	}

	public getAccount(request: GetAccountRequest) {
		return this.accountService.getAccount(request)
	}
}

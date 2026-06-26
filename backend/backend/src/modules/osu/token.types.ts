export type AccessToken = string & { readonly __brand: "AccessToken" };

export type Token = {
	accessToken: AccessToken;
	expires: number;
};

export type OsuToken = {
	token_type: string;
	expires_in: number;
	access_token: string;
};

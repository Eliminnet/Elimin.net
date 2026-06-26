import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class ToFloatPipe implements PipeTransform {
	constructor() {}

	transform(value: string): number {
		console.log(value);

		if (!/^(0|[1-9]\d*)(\.\d+)?$/.test(value)) {
			throw new BadRequestException("Invalid input");
		}

		return Number(value);
	}
}

import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class ToNumberPipe implements PipeTransform {
	constructor() {}

	transform(value: string): number {
		if (!/^(0|[1-9]\d*)$/.test(value)) {
			throw new BadRequestException("Invalid input");
		}

		return Number(value);
	}
}

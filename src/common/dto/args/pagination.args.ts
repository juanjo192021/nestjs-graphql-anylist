import { ArgsType, Field } from "@nestjs/graphql";
import { IsNumber, IsOptional, IsPositive, Min } from "class-validator";

@ArgsType()
export class PaginationArgs {
  @Field(() => Number, { defaultValue: 0, nullable: true })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Min(0)
  offset?: number = 0
  @Field(() => Number, { defaultValue: 10, nullable: true })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Min(1)
  limit?: number = 10;
}
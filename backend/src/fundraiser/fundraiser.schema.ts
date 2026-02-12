import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FundraiserDocument = Fundraiser & Document;

@Schema({ timestamps: true })
export class Fundraiser {

  @Prop({ required: true })
  declare title: string;

  @Prop({ required: true })
  declare description: string;

  @Prop({ required: true })
  declare goalAmount: number;

  @Prop({ default: 0 })
  declare collectedAmount: number;

  @Prop({ required: true })
  declare creatorId: Types.ObjectId;

  @Prop({ default: true })
  declare isActive: boolean;

  @Prop({ type: [String], default: [] })
  declare tags: string[];

  @Prop()
  declare deadline: Date;
}

export const FundraiserSchema = SchemaFactory.createForClass(Fundraiser);

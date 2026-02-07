import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FundraiserDocument = Fundraiser & Document;

@Schema({ timestamps: true })
export class Fundraiser {

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  goalAmount: number;

  @Prop({ default: 0 })
  collectedAmount: number;

  @Prop({ required: true })
  creatorId: Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop()
  deadline: Date;
}

export const FundraiserSchema = SchemaFactory.createForClass(Fundraiser);

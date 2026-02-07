import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LogisticOfferDocument = LogisticOffer & Document;

@Schema({ timestamps: true })
export class LogisticOffer {

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  creatorId: Types.ObjectId;

  @Prop({ required: true })
  district: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  deadline: Date;
}

export const LogisticOfferSchema = SchemaFactory.createForClass(LogisticOffer);

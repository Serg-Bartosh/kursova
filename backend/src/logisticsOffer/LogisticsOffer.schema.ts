import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LogisticOfferDocument = LogisticOffer & Document;

@Schema({ timestamps: true })
export class LogisticOffer {

  @Prop({ required: true })
  declare title: string;

  @Prop({ required: true })
  declare description: string;

  @Prop({ required: true })
  declare price: number;

  @Prop({ required: true })
  declare creatorId: Types.ObjectId;

  @Prop({ required: true })
  declare district: string;

  @Prop({ default: true })
  declare isActive: boolean;
  @Prop()
  declare deadline: Date;
}

export const LogisticOfferSchema = SchemaFactory.createForClass(LogisticOffer);

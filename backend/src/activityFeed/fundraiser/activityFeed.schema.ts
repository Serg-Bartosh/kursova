import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ActivityFeedDocument = ActivityFeed & Document;

@Schema({ timestamps: true })
export class ActivityFeed {

  @Prop({ required: true })
  declare title: string;

  @Prop({ required: true })
  declare description: string;

  @Prop({ required: true })
  declare creatorId: Types.ObjectId;

  @Prop({ required: false })
  declare photoUrl?: string;
}

export const ActivityFeedSchema = SchemaFactory.createForClass(ActivityFeed);

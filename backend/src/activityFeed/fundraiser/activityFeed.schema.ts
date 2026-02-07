import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ActivityFeedDocument = ActivityFeed & Document;

@Schema({ timestamps: true })
export class ActivityFeed {

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  creatorId: Types.ObjectId;

  @Prop({ required: false })
  photoUrl?: string;
}

export const ActivityFeedSchema = SchemaFactory.createForClass(ActivityFeed);

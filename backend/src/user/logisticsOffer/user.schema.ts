import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {

  @Prop({ required: true })
  declare username: string;

  @Prop({ required: true })
  declare email: string;

  @Prop({ required: true })
  declare password: string;

  @Prop({ required: false })
  declare description: string;

  @Prop({ required: false })
  declare age: number;

  @Prop({ required: false })
  declare district: string;
  @Prop({ default: true })
  declare role: string;


  // TODO: подумать про подвязку карты если над
}

export const UserSchema = SchemaFactory.createForClass(User);
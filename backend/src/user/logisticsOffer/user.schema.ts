import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {

  @Prop({ required: true })
  username: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: false })
  description: string;

  @Prop({ required: false })
  age: number;

  @Prop({ required: false })
  district: string;

  @Prop({ default: true })
  role: string;


  // TODO: подумать про подвязку карты если над
}

export const UserSchema = SchemaFactory.createForClass(User);
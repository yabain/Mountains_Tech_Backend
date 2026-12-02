import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ActivityDocument = Activity & Document;

@Schema({ timestamps: true })
export class Activity {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true, unique: true })
  slug!: string;

  @Prop({ type: String })
  excerpt?: string;

  // Description longue (texte brut) — complément de l'excerpt pour le détail
  @Prop({ type: String })
  description?: string;

  @Prop({ type: String })
  coverUrl?: string;

  // imageUrl : alias/fallback de coverUrl pour compatibilité frontend
  @Prop({ type: String })
  imageUrl?: string;

  @Prop({ type: String })
  category?: string;

  // date : date lisible ou ISO string affichée en frontend (ex: "15 oct. 2026")
  @Prop({ type: String })
  date?: string;

  // location : lieu de l'activité
  @Prop({ type: String })
  location?: string;

  // publisherName / publisherImage : nom et photo de l'entité publiant l'activité
  @Prop({ type: String })
  publisherName?: string;

  @Prop({ type: String })
  publisherImage?: string;

  @Prop({ type: String, default: 'DRAFT' })
  status!: string; // DRAFT | PUBLISHED | ARCHIVED

  @Prop({ type: Date })
  publishedAt?: Date;

  @Prop({ type: String })
  createdBy?: string;
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);

ActivitySchema.index({ status: 1 });
ActivitySchema.index({ category: 1 });
ActivitySchema.index({ title: 'text', excerpt: 'text' });

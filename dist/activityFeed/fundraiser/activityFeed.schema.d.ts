import { Document, Types } from 'mongoose';
export type ActivityFeedDocument = ActivityFeed & Document;
export declare class ActivityFeed {
    title: string;
    description: string;
    creatorId: Types.ObjectId;
    photoUrl?: string;
}
export declare const ActivityFeedSchema: import("mongoose").Schema<ActivityFeed, import("mongoose").Model<ActivityFeed, any, any, any, (Document<unknown, any, ActivityFeed, any, import("mongoose").DefaultSchemaOptions> & ActivityFeed & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, ActivityFeed, any, import("mongoose").DefaultSchemaOptions> & ActivityFeed & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, ActivityFeed>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ActivityFeed, Document<unknown, {}, ActivityFeed, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ActivityFeed & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, ActivityFeed, Document<unknown, {}, ActivityFeed, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ActivityFeed & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, ActivityFeed, Document<unknown, {}, ActivityFeed, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ActivityFeed & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    creatorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, ActivityFeed, Document<unknown, {}, ActivityFeed, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ActivityFeed & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    photoUrl?: import("mongoose").SchemaDefinitionProperty<string | undefined, ActivityFeed, Document<unknown, {}, ActivityFeed, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ActivityFeed & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, ActivityFeed>;

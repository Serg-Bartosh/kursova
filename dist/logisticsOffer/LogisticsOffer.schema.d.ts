import { Document, Types } from 'mongoose';
export type LogisticOfferDocument = LogisticOffer & Document;
export declare class LogisticOffer {
    title: string;
    description: string;
    price: number;
    creatorId: Types.ObjectId;
    district: string;
    isActive: boolean;
    deadline: Date;
}
export declare const LogisticOfferSchema: import("mongoose").Schema<LogisticOffer, import("mongoose").Model<LogisticOffer, any, any, any, (Document<unknown, any, LogisticOffer, any, import("mongoose").DefaultSchemaOptions> & LogisticOffer & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, LogisticOffer, any, import("mongoose").DefaultSchemaOptions> & LogisticOffer & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, LogisticOffer>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, LogisticOffer, Document<unknown, {}, LogisticOffer, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    price?: import("mongoose").SchemaDefinitionProperty<number, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    creatorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    district?: import("mongoose").SchemaDefinitionProperty<string, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deadline?: import("mongoose").SchemaDefinitionProperty<Date, LogisticOffer, Document<unknown, {}, LogisticOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<LogisticOffer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, LogisticOffer>;

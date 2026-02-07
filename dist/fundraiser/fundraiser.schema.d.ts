import { Document, Types } from 'mongoose';
export type FundraiserDocument = Fundraiser & Document;
export declare class Fundraiser {
    title: string;
    description: string;
    goalAmount: number;
    collectedAmount: number;
    creatorId: Types.ObjectId;
    isActive: boolean;
    tags: string[];
    deadline: Date;
}
export declare const FundraiserSchema: import("mongoose").Schema<Fundraiser, import("mongoose").Model<Fundraiser, any, any, any, (Document<unknown, any, Fundraiser, any, import("mongoose").DefaultSchemaOptions> & Fundraiser & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Fundraiser, any, import("mongoose").DefaultSchemaOptions> & Fundraiser & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, Fundraiser>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Fundraiser, Document<unknown, {}, Fundraiser, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    goalAmount?: import("mongoose").SchemaDefinitionProperty<number, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    collectedAmount?: import("mongoose").SchemaDefinitionProperty<number, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    creatorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    tags?: import("mongoose").SchemaDefinitionProperty<string[], Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deadline?: import("mongoose").SchemaDefinitionProperty<Date, Fundraiser, Document<unknown, {}, Fundraiser, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Fundraiser & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Fundraiser>;

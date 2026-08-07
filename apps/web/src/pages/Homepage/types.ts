export interface IFileSystemEntity {
    name: string;
    type: 'folder' | 'file';
    children: IFileSystemEntity[];
    parent?: string;
    parent_id?: number;
}

export type IEntityComponentProps = {
    system: any,
    name: IFileSystemEntity["name"];
    type: IFileSystemEntity["type"];
    entityChildren: IFileSystemEntity["children"];
    parent_id?: IFileSystemEntity["parent_id"];
    handleAddEntity: (
        name: IFileSystemEntity["name"],
        type: IFileSystemEntity["type"],
        parent: IFileSystemEntity["parent"],
        parent_id?: IFileSystemEntity["parent_id"]
    ) => void;
}
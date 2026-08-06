export interface IFileSystemEntity {
    name: string;
    type: 'folder' | 'file';
    children: IFileSystemEntity[];
    parent?: string;
}

export type IEntityComponentProps = {
    name: IFileSystemEntity["name"];
    type: IFileSystemEntity["type"];
    entityChildren: IFileSystemEntity["children"];
    handleAddEntity: (name: IFileSystemEntity["name"], type: IFileSystemEntity["type"], parent: IFileSystemEntity["parent"]) => void;
}
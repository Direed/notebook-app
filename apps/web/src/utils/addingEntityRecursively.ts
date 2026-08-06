import type {IFileSystemEntity} from "@pages/Homepage/types.ts";

const addingEntityRecursively = (entities: IFileSystemEntity, entity: IFileSystemEntity): IFileSystemEntity => {
    if(entity?.parent === entities?.name) {
        return {
            ...entities,
            children: entities.children?.length && entities.children.find((elem) => elem.name === entity.name) ? [...entities.children.map((item) => {
                if(item.name === entity.name) {
                    return entity;
                }

                return item;
            })] : [...entities.children, entity],
        }
    } else if(entities?.children?.length) {
        let obj = [];
        for (let i = 0; i < entities.children.length; i++) {
            obj = [...obj, addingEntityRecursively(entities.children[i], entity)];
        }

        return  {
            ...entities,
            children: [...obj],
        };
    } else {
        return entities;
    }
}


export default addingEntityRecursively;
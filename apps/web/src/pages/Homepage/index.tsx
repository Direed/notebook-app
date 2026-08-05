import styles from "./styles.module.css";
import {apiService, METHODS} from "@/api/api.ts";
import {use, useEffect, useState, useTransition} from "react";
import {Button, Heading, Input, Menu} from "@chakra-ui/react";
import { MdAddCircle, MdCancel, MdOutlineDone, MdFolder, MdNote } from "react-icons/md";
import { getDefaultFileSystem } from "@/api/fileSystems";

const request = async (values) => {
    return await apiService(METHODS.GET, 'http://localhost:3000/filesystem', values);
}

interface IFileSystemEntity {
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

const recursion = (entities: IFileSystemEntity, entity: IFileSystemEntity): IFileSystemEntity => {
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
            obj = [...obj, recursion(entities.children[i], entity)];
        }

        return  {
            ...entities,
            children: [...obj],
        };
    } else {
        return entities;
    }
}

const Entity: React.FC<IEntityComponentProps> = ({name, type, entityChildren, handleAddEntity}) => {
    const [typeCreatingEntity, setTypeCreatingEntity] = useState<IFileSystemEntity["type"]>();
    const [nameFile, setNameFile] = useState<string>('');

    const handleCancelAddingName = () => {
        setTypeCreatingEntity(undefined);
        setNameFile('');
    };

    const handleAddingName = () => {
        if(nameFile) {
            handleAddEntity(nameFile, typeCreatingEntity, name)
        }
        handleCancelAddingName();
    }

    return (
        <div className={styles.entity}>
            <div className={styles.entityHeading}>
                {type === 'folder' ? <MdFolder size={25} /> : <MdNote size={25} /> }
                <h2>{name}</h2>
                <Menu.Root>
                    <Menu.Trigger>
                        <MdAddCircle size={20} />
                    </Menu.Trigger>
                    <Menu.Positioner>
                        <Menu.Content>
                            <Menu.Item value='folder' onClick={() => setTypeCreatingEntity('folder')}>
                                Create folder
                            </Menu.Item>
                            <Menu.Item value='note' onClick={() => setTypeCreatingEntity('file')}>
                                Create note
                            </Menu.Item>
                        </Menu.Content>
                    </Menu.Positioner>
                </Menu.Root>
            </div>
            <div className={styles.subEntities} style={{marginLeft: '20px'}}>
                {!!entityChildren?.length && entityChildren?.map((entity, index) => {
                    return <Entity
                        key={`${entity.name}${index}`}
                        name={entity.name}
                        type={entity.type}
                        entityChildren={entity.children}
                        handleAddEntity={(name, type, parent) => handleAddEntity(name, type, parent)}
                    />
                })}
                {typeCreatingEntity &&  (
                    <div className={styles.entityInput}>
                        <Input
                            type="text"
                            placeholder="Enter entity name"
                            value={nameFile}
                            onChange={(e) => setNameFile(e.target.value)}
                            onKeyDown={(e) => {
                                if(e.key === 'Enter') {
                                    handleAddingName();
                                }
                                if(e.key === 'Escape') {
                                    handleCancelAddingName();
                                }
                            }}
                        />
                        <MdOutlineDone
                            size={20}
                            onClick={handleAddingName}
                        />
                        <MdCancel size={20} onClick={handleCancelAddingName} />
                    </div>
                )}
            </div>
        </div>
    )
};

const delay = new Promise(resolve => setTimeout(resolve, 2000));

export default function Homepage(){
    const [isLoading, startTransition] = useTransition();
    const [fileSystems, setFileSystems] = useState(null);
    const [structure, setStructure] = useState<IFileSystemEntity>({
        name: 'root',
        type: 'folder',
        children: []
    });

    useEffect(() => {

        startTransition(async () => {
            try {
                await delay;
                const fileSystem = await getDefaultFileSystem();

                startTransition(() => {
                    setFileSystems(fileSystem);
                })
            } catch (e) {
                console.log(e, 'e in file system')
            }
        })
    }, [])

    const handleAddEntity = (
        name: IFileSystemEntity["name"],
        type: IFileSystemEntity["type"],
        parent:IFileSystemEntity["parent"]
    ) => {
        setStructure((prev) => ({
            ...recursion(prev, {
                name,
                type,
                children: [],
                parent,
            })
        }))
    }

    console.log(isLoading, 'isLoading')

    if(isLoading) {
        return (
            <div className={styles.emptyLayout}>
                <Heading>
                    Loading your default file system...
                </Heading>
            </div>
        )
    }

    if(!fileSystems) {
        return (
            <div className={styles.emptyLayout}>
                <div className={styles.creationLayout}>
                    <Heading>
                        Please to start create your first file system
                    </Heading>
                    <Button
                        loading={isLoading}
                        loadingText="Creating file system..."
                    >
                        Create file system
                    </Button>
                </div>
            </div>
        )
    }


    return (
        <div className={styles.layout}>
            <div className={styles.fileSystem}>
                <Heading size='md'>File system:</Heading>
                <Entity
                    name={structure.name}
                    type={structure.type}
                    entityChildren={structure.children}
                    handleAddEntity={(name, type, parent) => handleAddEntity(name, type, parent)}
                />
            </div>
            <div className={styles.viewer}>

            </div>
        </div>
    )
}
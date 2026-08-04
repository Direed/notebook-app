import styles from "./styles.module.css";
import {apiService} from "@/api/api.ts";
import {Children, useMemo, useState} from "react";
import {Button, Heading, Input, Menu, useMenu} from "@chakra-ui/react";
import { MdAddCircle, MdCancel, MdOutlineDone, MdFolder, MdNote } from "react-icons/md";


const request = async (_, values) => {

    const res = await apiService('POST', 'http://localhost:3000/auth/login', values);
}

const Entity = ({name, type, entityChildren, handleAddEntity}) => {
    const [typeCreatingEntity, setTypeCreatingEntity] = useState<'folder' | 'file'>();
    const [nameFile, setNameFile] = useState('');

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
                        key={index}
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
                                    handleAddEntity(nameFile, typeCreatingEntity, name)
                                    setTypeCreatingEntity(undefined);
                                }
                                if(e.key === 'Escape') {
                                    setTypeCreatingEntity(undefined);
                                }
                            }}
                        />
                        <MdOutlineDone
                            size={20}
                            onClick={() => {
                                handleAddEntity(nameFile, typeCreatingEntity, name);
                                setTypeCreatingEntity(undefined);
                            }}
                        />
                        <MdCancel size={20} onClick={() => setTypeCreatingEntity(undefined)} />
                    </div>
                )}
            </div>
        </div>
    )
};

export default function Homepage(){
    const [structure, setStructure] = useState({
        name: 'root',
        type: 'folder',
        children: [

        ]
    });
    const [typeCreatingEntity, setTypeCreatingEntity] = useState<'folder' | 'file'>();
    const [nameFile, setNameFile] = useState('');

    const handleAddEntity = (name: string, type: 'folder' | 'file', parent: string) => {
        setStructure((prev) => ({
            ...recursion(prev, {
                name,
                type,
                children: [],
                parent,
            })
        }))
    }

    const recursion = (entities, entity) => {
        if(entity?.parent === entities?.name) {
            const res = {
                ...entities,
                children: entities.children?.length && entities.children.find((elem) => elem.name === entity.name) ? [...entities.children.map((item) => {
                    if(item.name === entity.name) {
                        return entity;
                    }

                    return item;
                })] : [...entities.children, entity],
            }

            return res;
        } else if(entities?.children?.length) {
            let obj = [];
            for (let i = 0; i < entities.children.length; i++) {
                obj = [...obj, recursion(entities.children[i], entity)];
            }

            const res = {
                ...entities,
                children: [...obj],
            };

            return res;
        } else {
            return entities;
        }
    }


    return (
        <div className={styles.layout}>
            <div className={styles.fileSystem}>
                <Heading size='md'>File system:</Heading>
                <div className={styles.entity}>
                    <div className={styles.entityHeading}>
                        {structure?.type === 'folder' ? <MdFolder size={25} /> : <MdNote size={25} /> }
                        <h2>{structure?.name}</h2>
                        <Menu.Root>
                            <Menu.Trigger>
                                <MdAddCircle size={20} />
                            </Menu.Trigger>
                            <Menu.Positioner>
                                <Menu.Content>
                                    <Menu.Item value='folder' onClick={() => setTypeCreatingEntity('folder')}>
                                        Create folder
                                    </Menu.Item>
                                    <Menu.Item value='file' onClick={() => setTypeCreatingEntity('file')}>
                                        Create note
                                    </Menu.Item>
                                </Menu.Content>
                            </Menu.Positioner>
                        </Menu.Root>
                    </div>

                    <div className={styles.subEntities} style={{marginLeft: '20px'}}>
                        {
                            !!structure?.children?.length && structure?.children?.map((entity, index) => {
                                return <Entity
                                    key={index}
                                    name={entity.name}
                                    type={entity.type}
                                    entityChildren={entity.children}
                                    handleAddEntity={(name, type, parent) => handleAddEntity(name, type, parent)}
                                />
                            })
                        }
                        {typeCreatingEntity &&  (
                            <div className={styles.entityInput}>
                                <Input
                                    type="text"
                                    placeholder="Enter entity name"
                                    value={nameFile}
                                    onChange={(e) => setNameFile(e.target.value)}
                                    onKeyDown={(e) => {
                                        if(e.key === 'Enter') {
                                            handleAddEntity(nameFile, typeCreatingEntity, 'root')
                                            setTypeCreatingEntity(undefined);
                                        }
                                        if(e.key === 'Escape') {
                                            setTypeCreatingEntity(undefined);
                                        }
                                    }}
                                />
                                <MdOutlineDone
                                    size={20}
                                    onClick={() => {
                                        handleAddEntity(nameFile, typeCreatingEntity, 'root');
                                        setTypeCreatingEntity(undefined);
                                    }}
                                />
                                <MdCancel size={20} onClick={() => setTypeCreatingEntity(undefined)} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className={styles.viewer}>

            </div>
        </div>
    )
}
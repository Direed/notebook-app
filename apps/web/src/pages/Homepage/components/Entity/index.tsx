import {useState} from "react";
import styles from "@pages/Homepage/styles.module.css";
import {MdAddCircle, MdCancel, MdFolder, MdNote, MdOutlineDone} from "react-icons/md";
import {Input, Menu} from "@chakra-ui/react";
import type {IFileSystemEntity, IEntityComponentProps} from "@pages/Homepage/types.ts";
import {createFile} from "@/api/files.ts";

const Entity: React.FC<IEntityComponentProps> = ({system, name, type, entityChildren, parent_id, handleAddEntity}) => {
    console.log(parent_id, 'parent_id')
    const [typeCreatingEntity, setTypeCreatingEntity] = useState<IFileSystemEntity["type"]>();
    const [nameFile, setNameFile] = useState<string>('');

    const handleCancelAddingName = () => {
        setTypeCreatingEntity(undefined);
        setNameFile('');
    };

    const handleAddingName = async () => {
        if(nameFile) {
            const createdEntity = await createFile(
                system.id,
                nameFile,
                typeCreatingEntity,
                Number(parent_id)
            )
            handleAddEntity(nameFile, typeCreatingEntity, name, createdEntity?.parent_id)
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
                        system={system}
                        name={entity.name}
                        type={entity.type}
                        entityChildren={entity.children}
                        parent_id={entity.id}
                        handleAddEntity={(name, type, parent, parentId) => handleAddEntity(name, type, parent, parentId)}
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

export default Entity;

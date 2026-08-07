export const recursiveTree = (array, parent_id = null, depth = 1) => {
    const tree = [...array.filter((entity) => entity.depth === depth && entity.parent_id === parent_id)];

    if(tree.length === 0) {
        return []
    }

    return tree.map((entity) => {
        return {
            ...entity,
            children: recursiveTree(array.filter(entity => entity.depth !== depth), entity.id, depth + 1),
        }
    })
}
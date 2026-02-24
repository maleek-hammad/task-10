export const findOne=async ({
    model,
    filter={},
    select = '',
    options ={}
}={}) => {
    const doc = model.findOne(filter).select(select)
    if (options.lean) {
        doc.lean()
    }
    if (options.populate) {
        doc.populate()
    }
    return await doc.exec()
}


export const create=async ({
    model,
    data = [{}],
    options ={}
}={}) => {
    return await model.create(data,options)
}


export const createOne=async ({
    model,
    data = {},
    options ={}
}={}) => {
    const[doc] =  await create({model,data:[data],options})
    return doc
}



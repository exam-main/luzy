import * as yup from 'yup'

export const userSchema = yup.object().shape({
    name:yup.string("name must be string").required().length(3,20),
    email:yup.string().required(),
    age:yup.number("age must bbee number").positive().required(),
    url:yup.string().url().required(),
    date:yup.date().default(() => new Date())
})
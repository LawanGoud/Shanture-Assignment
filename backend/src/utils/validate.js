import Joi from 'joi';

export const dateRangeSchema = Joi.object({
  start: Joi.date().iso().required(),
  end: Joi.date().iso().required(),
});


export function validate(schema, source='query', opts = {}){
  const options = { allowUnknown: true, ...opts };
  return (req,res,next)=>{
    const { error, value } = schema.validate(req[source], options);
    if(error) return res.status(400).json({ error: error.message });
    req[source] = value;
    next();
  };
}
 
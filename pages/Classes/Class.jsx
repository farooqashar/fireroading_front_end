import React, { useState, useEffect } from "react";
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import { red } from '@mui/material/colors';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LinkIcon from '@mui/icons-material/Link';

export default function Course(props) {

  const { course } = props;
  const [data, setData] = useState(null);
  const [lookupFailed, setLookupFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  useEffect(() => {
    setData(null);
    setLookupFailed(false);
    if (!course) return;

    const controller = new AbortController();
    fetch(`https://fireroad.mit.edu/courses/lookup/${encodeURIComponent(course)}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Course lookup failed');
        return response.json();
      })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLookupFailed(true);
      });
    return () => controller.abort();
  }, [course]);

return (
        <>

<br></br>
<Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar aria-label="course" sx={{ bgcolor: red[500] }}>
            {course}
          </Avatar>
        }
        title={data?.title}
        subheader={course}
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary" component="p">
            {lookupFailed ? 'Course details are unavailable.' : data?.description}
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        {data?.url && (
          <IconButton href={data.url} aria-label="Course catalog">
            <LinkIcon />
          </IconButton>
        )}
        <IconButton
          sx={(theme) => ({
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            marginLeft: 'auto',
            transition: theme.transitions.create('transform', {
              duration: theme.transitions.duration.shortest,
            }),
          })}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </IconButton>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography paragraph>Rating: {data?.rating} </Typography>
            <Typography paragraph>Instructors: {data?.instructors}</Typography>
            <Typography paragraph>Units: {data?.total_units}</Typography>
        </CardContent>
      </Collapse>
    </Card>
    <br></br>
    <br></br>
    <br></br>
    </>
)

}
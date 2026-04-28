// This is your entry file! Refer to it when you render:
// npx remotion render <entry-file> HelloWorld out/video.mp4

// import {Fragment} from 'react';
import {registerRoot} from 'remotion';

import {EventComposition} from 'shortvid.io/remotion/compositions/templates/events/Event.composition';
import {SponsorsComposition} from 'shortvid.io/remotion/compositions/templates/sponsors/Sponsors.composition';
import {StreamingComposition} from 'shortvid.io/remotion/compositions/templates/streamings/Streaming.composition';
import {TalkComposition} from 'shortvid.io/remotion/compositions/templates/talks/Talk.composition';

const RemotionRoot = () => {
	return (
		<>
			<TalkComposition />
			<EventComposition />
			<StreamingComposition />
			<SponsorsComposition />
		</>
	);
};


registerRoot(RemotionRoot);
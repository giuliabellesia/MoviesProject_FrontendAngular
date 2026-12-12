import { StreamingChannel } from "./StreamingChannel";

export interface Movie {
id: number;
title: string;
description: string;
streaming_channel:StreamingChannel;
}
// proprietà di un film, in linea con quanto sappiamo ci verrà fornito dal backend.